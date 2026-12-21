import {DocumentProps, Head, Html, Main, NextScript} from "next/document";
import {langOfPage} from "@/util/lang";


// Only here to set the page language, which search engines and screen readers read.
export default function Document({__NEXT_DATA__}: DocumentProps) {
  return (
    <Html lang={langOfPage(__NEXT_DATA__.page)}>
      <Head/>
      <body>
        <Main/>
        <NextScript/>
      </body>
    </Html>
  )
}
