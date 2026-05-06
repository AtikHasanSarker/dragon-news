import LeftSideBar from "@/app/components/homepage/news/LeftSideBar";
import NewsCard from "@/app/components/homepage/news/NewsCard";
import RightSideBar from "@/app/components/homepage/news/RightSideBar";
import { getCategories, getNewsByCategoryID } from "@/lib/data";


const NewsPage = async ({params}) => {
    const {id} = await params;
  const categories = await getCategories();
  const news = await getNewsByCategoryID(id);
  console.log(news);
  return (
    <div className="grid grid-cols-12 gap-4 mt-20">
      <LeftSideBar categories={categories} activeId={id} />
      <div className="col-span-6">
        <h2 className="font-bold">News By Category</h2>
        <div className="mt-6  space-y-6">
          {news.length > 0 ? (
            news.map((newsItem) => (
              <NewsCard key={newsItem._id} news={newsItem} />
            ))
          ) : (
            <h2 className="text-center py-20 font-semibold">
              No news found for this category.
            </h2>
          )}
        </div>
      </div>
      <RightSideBar />
    </div>
  );
};

export default NewsPage;
