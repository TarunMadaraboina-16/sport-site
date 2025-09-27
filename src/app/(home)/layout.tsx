import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

type HomeLayoutProps = {
  children: React.ReactNode;
};

export default function HomeLayout(props: HomeLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {props.children}
      </main>
      <Footer />
    </div>
  );
}