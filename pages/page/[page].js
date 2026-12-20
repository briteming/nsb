import PostsIndex from "@components/PostsIndex";
import { getPostsPage, getPostsPageCount, getSortedPosts } from "@utils/posts";

export default PostsIndex;

export async function getStaticPaths() {
  const pageCount = getPostsPageCount(getSortedPosts().length);
  const paths = Array.from({ length: pageCount - 1 }, (_, i) => ({
    params: { page: String(i + 2) },
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  return { props: getPostsPage(Number(params.page)) };
}
