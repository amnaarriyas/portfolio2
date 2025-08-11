import Head from "next/head";
import HomePage from "../components/HomePage";

export default function Home() {
  return (
    <>
      <Head>
        <title>Amna Riyas</title>
        <meta name="description" content="Amna Riyas" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <HomePage />
    </>
  );
}
