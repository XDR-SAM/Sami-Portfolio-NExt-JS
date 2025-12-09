import Footer from "@/components/Footer";

export const metadata = {
  title: "Abdullah Al Sami | About"
};
export default function Layout({ children }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
