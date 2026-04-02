import { PostSection } from "@/components/PostSection";

export default function Page() {
	return (
		<div>
			<h5>Posts</h5>
			<a className={"btn btn-primary"} href={"/posts/create"}>
				Create Post
			</a>
			<PostSection />
		</div>
	);
}
