import PageSchema from "@/components/page-schema";

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema
        type="ContactPage"
        name="Contact"
        description="How to reach Harsh Khetia, full stack developer and AI engineer."
        path="/contact"
      />
      {children}
    </>
  );
}
