import { PostSection } from "@/components/PostSection";

export default function Page() {
	return (
		<div>
			<h3 className="ms-1 mb-3 mt-1">Posts</h3>
			<a className={"btn btn-primary"} href={"/posts/create"}>
				Create Post
			</a>
			<PostSection />
		</div>
	);
}
