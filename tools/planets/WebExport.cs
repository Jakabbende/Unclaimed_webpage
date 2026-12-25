using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using Unclaimed;
using G = System.Globalization.CultureInfo;

public static class WebExport
{
    static string N(float f) => f.ToString("R", G.InvariantCulture);
    static string C(Color c) => $"[{N(c.r)},{N(c.g)},{N(c.b)},{N(c.a)}]";
    static string Q(string s) => "\"" + s.Replace("\\", "/").Replace("\"", "'") + "\"";
    static readonly HashSet<string> done = new HashSet<string>();
    static string outDir;

    public static void Run()
    {
        outDir = Path.GetFullPath("../raw");
        EditorSceneManager.OpenScene("Assets/MainMenu.unity");
        foreach (var view in Resources.FindObjectsOfTypeAll<PlanetView>().Where(v => v.gameObject.scene.IsValid())) Planet(view);
        EditorApplication.Exit(0);
    }

    static void Planet(PlanetView view)
    {
        Transform root = view.transform;
        var json = new StringBuilder();
        Matrix4x4 globe = root.worldToLocalMatrix * view.globe.localToWorldMatrix;
        json.Append("{\"globe\":[" + string.Join(",", Enumerable.Range(0, 16).Select(i => N(globe[i]))) + "],\"materials\":{");
        var mats = new Dictionary<string, Material>();
        var parts = new List<string>();
        using (var bin = new BinaryWriter(File.Create($"{outDir}/{view.planet}.bin")))
        {
            foreach (var r in root.GetComponentsInChildren<Renderer>(true))
            {
                var filter = r.GetComponent<MeshFilter>();
                bool hidden = !r.enabled || !Active(r.transform, root);
                if (filter == null || filter.sharedMesh == null) { Debug.Log($"WEBEXPORT skip {view.planet} {Name(r.transform, root)} {r.GetType().Name}"); continue; }
                bool inGlobe = r.transform.IsChildOf(view.globe);
                Matrix4x4 m = (inGlobe ? view.globe : root).worldToLocalMatrix * r.transform.localToWorldMatrix;
                Mesh mesh = filter.sharedMesh;
                Vector3[] p = mesh.vertices, n = mesh.normals; Vector2[] uv = mesh.uv; Color[] colors = mesh.colors;
                Matrix4x4 nm = m.inverse.transpose;
                bool flip = m.determinant < 0;
                for (int s = 0; s < mesh.subMeshCount; s++)
                {
                    Material mat = r.sharedMaterials[Mathf.Min(s, r.sharedMaterials.Length - 1)];
                    if (mat == null) continue;
                    mats[mat.name] = mat;
                    long at = bin.BaseStream.Position;
                    foreach (var v in p) { var w = m.MultiplyPoint3x4(v); bin.Write(-w.x); bin.Write(w.y); bin.Write(w.z); }
                    for (int i = 0; i < p.Length; i++) { var w = i < n.Length ? nm.MultiplyVector(n[i]).normalized : Vector3.up; bin.Write(-w.x); bin.Write(w.y); bin.Write(w.z); }
                    for (int i = 0; i < p.Length; i++) { var t = i < uv.Length ? uv[i] : Vector2.zero; bin.Write(t.x); bin.Write(1 - t.y); }
                    int[] tri = mesh.GetTriangles(s);
                    for (int i = 0; i < tri.Length; i += 3) { bin.Write(tri[i]); bin.Write(tri[i + (flip ? 1 : 2)]); bin.Write(tri[i + (flip ? 2 : 1)]); }
                    parts.Add($"{{\"name\":{Q(Name(r.transform, root))},\"globe\":{(inGlobe ? "true" : "false")},\"hidden\":{(hidden ? "true" : "false")},\"mat\":{Q(mat.name)},\"at\":{at},\"points\":{p.Length},\"index\":{tri.Length},\"colors\":{colors.Length},\"order\":{r.sortingOrder}}}");
                }
            }
        }
        json.Append(string.Join(",", mats.Values.Select(Describe)));
        json.Append("},\"parts\":[" + string.Join(",\n", parts) + "]}");
        File.WriteAllText($"{outDir}/{view.planet}.json", json.ToString());
        Debug.Log($"WEBEXPORT {view.planet} parts={parts.Count} materials={mats.Count}");
    }

    static bool Active(Transform t, Transform root) { for (; t != root; t = t.parent) if (!t.gameObject.activeSelf) return false; return true; }
    static string Name(Transform t, Transform root) { string s = t.name; for (t = t.parent; t != null && t != root; t = t.parent) s = t.name + "/" + s; return s; }

    static string Describe(Material m)
    {
        var s = new StringBuilder($"{Q(m.name)}:{{\"shader\":{Q(m.shader.name)},\"queue\":{m.renderQueue},\"keywords\":{Q(string.Join(" ", m.shaderKeywords))}");
        foreach (var f in new[] { "_Surface", "_Blend", "_SrcBlend", "_DstBlend", "_Cull", "_Cutoff", "_AlphaClip", "_Smoothness", "_Metallic", "_ZWrite" })
            if (m.HasProperty(f)) s.Append($",\"{f}\":{N(m.GetFloat(f))}");
        foreach (var c in new[] { "_BaseColor", "_EmissionColor" }) if (m.HasProperty(c)) s.Append($",\"{c}\":{C(m.GetColor(c))}");
        foreach (var t in new[] { "_BaseMap", "_EmissionMap", "_BumpMap" })
            if (m.HasProperty(t) && m.GetTexture(t) is Texture2D pic)
            {
                Vector2 scale = m.GetTextureScale(t), move = m.GetTextureOffset(t);
                s.Append($",\"{t}\":{Q(pic.name)},\"{t}_ST\":[{N(scale.x)},{N(scale.y)},{N(move.x)},{N(move.y)}],\"{t}_wrap\":\"{pic.wrapModeU} {pic.wrapModeV}\"");
                Picture(pic);
            }
        return s.Append("}").ToString();
    }

    static void Picture(Texture2D pic)
    {
        if (!done.Add(pic.name)) return;
        var rt = RenderTexture.GetTemporary(pic.width, pic.height, 0, RenderTextureFormat.ARGB32, pic.isDataSRGB ? RenderTextureReadWrite.sRGB : RenderTextureReadWrite.Linear);
        Graphics.Blit(pic, rt);
        var old = RenderTexture.active; RenderTexture.active = rt;
        var copy = new Texture2D(pic.width, pic.height, TextureFormat.RGBA32, false, !pic.isDataSRGB);
        copy.ReadPixels(new Rect(0, 0, pic.width, pic.height), 0, 0); copy.Apply();
        RenderTexture.active = old; RenderTexture.ReleaseTemporary(rt);
        File.WriteAllBytes($"{outDir}/{pic.name}.png", copy.EncodeToPNG());
        Debug.Log($"WEBEXPORT picture {pic.name} {pic.width}x{pic.height} srgb={pic.isDataSRGB}");
    }
}
