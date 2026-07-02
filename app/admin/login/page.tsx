import SiteShell from "@/components/site-shell";
import AdminLoginForm from "@/components/admin-login-form";

export const metadata = {
    title: "Admin Login",
};

export default function AdminLoginPage() {
    return (
        <SiteShell>
            <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
                <AdminLoginForm />
            </section>
        </SiteShell>
    );
}
