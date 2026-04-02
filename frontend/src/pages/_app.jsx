import { Navbar } from "@/components/Navbar";
import { AuthProvider } from "./AuthProvider";

export default function App({ Component, pageProps }) {
    return (
        <AuthProvider>
            <Navbar />
            <Component {...pageProps} />
        </AuthProvider>
    );
}
