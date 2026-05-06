import { getCategories, getNewsByCategoryID } from "@/lib/data";
import LeftSideBar from "../components/homepage/news/LeftSideBar";
import RightSideBar from "../components/homepage/news/RightSideBar";
import NewsCard from "../components/homepage/news/NewsCard";


export default async function Home() {
  const categories = await getCategories();
  const news = await getNewsByCategoryID("01");
  console.log(news);
  return (
    <div className="grid grid-cols-12 gap-4 mt-20">
      <LeftSideBar categories={categories} activeId={null} />
      <div className="col-span-6">
        <h2 className="font-bold">Dragon News Home</h2>
        <div className="mt-6 space-y-6">
          {news.map((newsItem) => (
              <NewsCard key={newsItem._id} news={newsItem} />
            ))}
        </div>
      </div>
      <RightSideBar />
    </div>
  );
}
