import React from "react";
import NavBar from "../components/NavBar";
import PageLayout from "../components/PageLayout";
import PageHeader from "../components/PageHeader";
import PageFooter from "../components/PageFooter";

export default function AboutPage() {
  return (
    <>
      <NavBar />
      <PageLayout>
        <PageHeader title="About" />
        {/* Add About content here */}
        <PageFooter />
      </PageLayout>
    </>
  );
}
