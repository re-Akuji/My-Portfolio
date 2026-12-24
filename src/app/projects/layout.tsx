import NavBar from "@/components/NavBar";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar projectPage />
      <main id="content" tabIndex={-1}>{children}</main>
    </>
  );
}
