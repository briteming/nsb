import PostsIndex from "@components/PostsIndex";
import { getPostsPage } from "@utils/posts";
import { generateRssPostsFeed } from "@utils/rss";

export default PostsIndex;

export async function getStaticProps() {
  generateRssPostsFeed();
  return { props: getPostsPage(1) };
}
