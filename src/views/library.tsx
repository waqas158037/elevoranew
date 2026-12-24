import { BookBrowser } from "@/components/book-browser";
import { CtaBand, Photo } from "@/components/ui";

export function LibraryView() {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-navy text-ivory">
        <Photo id="library" eager position="50% 45%" sizes="100vw" className="!absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/85 via-45% to-navy/30" />
        <div className="wrap py-20 lg:py-32">
          <h1 className="t-page max-w-[12ch]">Knowledge Worth Keeping.</h1>
          <p className="t-lead mt-6 max-w-[46ch]">
            Guides and workbooks for learning at your own pace, to download, write in and return to. The library is being prepared, starting with these six collections.
          </p>
        </div>
      </section>
      <section className="wrap section"><BookBrowser /></section>
      <CtaBand title="Looking for a particular subject?" text="Tell us what you would like to read. It helps us decide which titles to prepare first." cta="Suggest a Subject" href="/contact" />
    </>
  );
}
