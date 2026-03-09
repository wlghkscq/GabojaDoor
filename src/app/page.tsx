import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { BrandPhilosophy } from "@/components/home/BrandPhilosophy";
import { BestProducts } from "@/components/home/BestProducts";
import { MDPicks } from "@/components/home/MDPicks";
import { Instagram } from "@/components/home/Instagram";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Header />
      <Hero />
      <Categories />
      <BrandPhilosophy />
      <BestProducts />
      <MDPicks />
      <Instagram />
    </main>
  );
}
