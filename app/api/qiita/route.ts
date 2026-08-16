import { QiitaResponse } from "@/domain/Article";
import axios from "axios";

// API route handler for fetching Qiita articles.
// This function is called when a GET request is made to the /api/qiita endpoint.
export async function GET() {
  try {
    const response = await axios.get<QiitaResponse[]>(
      "https://qiita.com/api/v2/items?query=user:Sicut_study&per_page=20",
      {
        headers: {
          Authorization: `Bearer ${process.env.QIITA_API_KEY}`,
        },
      },
    );

    const items = response.data.map((item) => ({
      id: item.id,
      title: item.title,
      url: item.url,
      image: "/qiita-article-placeholder.png",
    }));

    return Response.json(items);
  } catch (error) {
    console.error("Failed to fetch Qiita articles:", error);
    return Response.json(
      { message: "Qiitaの記事を取得できませんでした。" },
      { status: 502 },
    );
  }
}
