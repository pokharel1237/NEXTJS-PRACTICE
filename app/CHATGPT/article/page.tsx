import LikeButton from "./like-button";

const ArticlePage = () => {
    const article={
        title: "Client Islands in Next.js",
        content: "Only small interactive parts should be client components."
    };
  return (
    <>
    <h1>{article.title}</h1>
    <p>{article.content}</p>
      <LikeButton/>
    </>
  );
};

export default ArticlePage;