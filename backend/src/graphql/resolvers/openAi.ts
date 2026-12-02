import OpenAI from "openai";
import checkAuth from "../../util/checkAuth.js";

const getOpenAIClient = () => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }
  return new OpenAI({ apiKey });
};

const openAiResolver = {
  Mutation: {
    async generateImage(_: any, { prompt, size }: any, context: any) {
      await checkAuth(context);

      try {
        const imageSize: "256x256" | "512x512" | "1024x1024" =
          size === "small"
            ? "256x256"
            : size === "medium"
            ? "512x512"
            : "1024x1024";

        const openai = getOpenAIClient();
        const response = await openai.images.generate({
          prompt,
          n: 1,
          size: imageSize,
        });

        const imageUrl = response.data?.[0]?.url;

        return {
          img: imageUrl,
        };
      } catch (error) {
        console.warn(error);
      }
    },

    async checkGrammar(_: any, { prompt }: any, context: any) {
      await checkAuth(context);

      try {
        const openai = getOpenAIClient();
        const response = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "user",
              content: `Correct this to standard English:\n${prompt}`,
            },
          ],
          temperature: 0,
          max_tokens: 150,
        });

        const corrected = response.choices?.[0]?.message?.content || "";
        return {
          img: corrected,
        };
      } catch (error) {
        console.warn(error);
      }
    },
  },
};
export { openAiResolver };
