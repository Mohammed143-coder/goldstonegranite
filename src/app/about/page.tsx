import { redirect } from "next/navigation";

/*
 * Commented out — moved to the Home page (#about) with founder section.
 */
export default function AboutPage() {
  redirect("/#about");
}
