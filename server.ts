import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, aiConfigured: Boolean(getGeminiClient()) });
  });

  app.post("/api/check-writing", async (req, res) => {
    try {
      const { mode, text, promptVi, expectedTenseName, expectedTenseKey } = req.body ?? {};
      if (typeof text !== "string" || !text.trim()) {
        return res.status(400).json({ error: "Em hãy viết ít nhất một câu tiếng Anh trước nhé." });
      }
      if (text.trim().length > 2000) {
        return res.status(400).json({ error: "Đoạn văn hơi dài (tối đa 2000 ký tự). Em rút gọn lại một chút nhé." });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            "Tính năng AI trợ giảng chưa có khóa kết nối (GEMINI_API_KEY). Toàn bộ bài học và phần máy tự chấm vẫn hoạt động bình thường!",
          code: "AI_NOT_CONFIGURED",
        });
      }

      const systemInstruction = `Bạn là thầy/cô giáo tiếng Anh vui tính, giảng bài siêu dễ hiểu cho học sinh cấp 1 và cấp 2 Việt Nam.
Quy tắc giảng bài của ứng dụng (TUYỆT ĐỐI tuân theo, không dùng từ chuyên môn khó hiểu như 'aspect', 'người gác cổng', 'mệnh đề quan hệ'):
- Dùng 2 câu hỏi: "Chuyện xảy ra LÚC NÀO? (Đã qua / Bây giờ / Sắp tới)" và "Lúc đó việc đang diễn ra KIỂU GÌ? (Nói chung / Đang làm dở / Đã xong rồi / Làm suốt từ trước tới lúc đó)".
- Luôn giải thích ngắn gọn (2-4 câu ngắn), khen điểm làm tốt trước rồi mới nhẹ nhàng chỉ lỗi nếu có (chia động từ, thiếu s/es, sai V2/V3, thiếu am/is/are, hoặc dùng sai từ vựng).
- Đưa ra 1 câu sửa lại tự nhiên và đúng nhất.`;

      const userPrompt =
        mode === "paragraph"
          ? `Học sinh viết một đoạn văn ngắn tự do về bản thân (mục tiêu dùng đa dạng các thì tiếng Anh, ít nhất 6 thì):
"""
${text.trim()}
"""
Hãy nhận xét dễ hiểu cho học sinh:
1. Khen điểm tốt.
2. Liệt kê các câu có lỗi ngữ pháp/chính tả/chia thì (nếu có) và sửa lại cho tự nhiên.
3. Gợi ý 1-2 câu hay để học sinh mở rộng thêm thì còn thiếu.`
          : `Đề bài hỏi học sinh: "${promptVi || ""}"
Thì mục tiêu cần dùng: ${expectedTenseName || expectedTenseKey || "phù hợp ngữ cảnh"}
Câu học sinh viết: "${text.trim()}"
Hãy kiểm tra xem câu đã đúng thì mục tiêu, đúng chia động từ (V2/V3, s/es, am/is/are...) và đúng nghĩa tự nhiên chưa.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isCorrect: {
                type: Type.BOOLEAN,
                description: "True if grammar, tense, and meaning are acceptable for a young learner.",
              },
              summaryVi: {
                type: Type.STRING,
                description: "Short encouraging feedback in simple Vietnamese for primary/secondary students.",
              },
              detectedTensesVi: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of tense names in Vietnamese detected in the student text.",
              },
              tipsVi: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "1 to 3 short specific tips or corrections in plain Vietnamese.",
              },
              improvedExample: {
                type: Type.STRING,
                description: "A clean corrected or more natural English version of the student's text.",
              },
            },
            required: ["isCorrect", "summaryVi", "detectedTensesVi", "tipsVi", "improvedExample"],
          },
        },
      });

      const raw = (response.text ?? "{}").trim();
      const parsed = JSON.parse(raw);
      return res.json(parsed);
    } catch (err: unknown) {
      console.error("Error in /api/check-writing:", err);
      const message = err instanceof Error ? err.message : "Unknown error";
      if (message.includes("403") || message.includes("API_KEY_INVALID")) {
        return res.status(403).json({
          error: "Khóa GEMINI_API_KEY chưa hợp lệ. Hãy kiểm tra lại trong Settings > Secrets.",
        });
      }
      if (message.includes("429") || message.includes("RESOURCE_EXHAUSTED")) {
        return res.status(429).json({
          error: "Trợ giảng AI đang bận hoặc hết lượt miễn phí tạm thời. Em dùng nút 'Máy tự kiểm tra' bên cạnh nhé!",
        });
      }
      return res.status(500).json({
        error: "Không kết nối được trợ giảng AI lúc này. Em dùng 'Máy tự kiểm tra' ở bên cạnh nhé!",
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
