import { Navbar } from "@/components/Navbar";
import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

export default function Document() {
	return (
		<Html lang="en" data-bs-theme="dark">
			<Head />
			<title>Database Application</title>
			<link
				href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
				rel="stylesheet"
				integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
				crossorigin="anonymous"
			/>
			<body>
				<Navbar />
				<Main />
				<NextScript />
				<Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" />
			</body>
		</Html>
	);
}
