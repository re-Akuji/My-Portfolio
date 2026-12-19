import Navbar from "@/components/NavBar";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar projectPage />
      <main id="content" tabIndex={-1}>{children}</main>
    </>
  );
}
