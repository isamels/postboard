import { useRouter } from "next/router";

export default function Page() {
	const router = useRouter();
	const { id } = router.query;

	return (
		<div>
			<p>Page for post w/ id {id}</p>
		</div>
	);
}
