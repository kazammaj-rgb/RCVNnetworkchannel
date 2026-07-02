import SiteShell from "@/components/site-shell";
import AdminDashboard from "@/components/admin-dashboard";

export const metadata = {
    title: "Admin Dashboard",
};

export default function AdminDashboardPage() {
    return (
        <SiteShell>
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <AdminDashboard />
            </section>
        </SiteShell>
    );
}
