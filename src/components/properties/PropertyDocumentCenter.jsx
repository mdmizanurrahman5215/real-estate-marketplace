
import { FileText, Download, FileCheck } from "lucide-react";

const PropertyDocumentCenter = ({ documents = [] }) => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-600">
            Project Resources
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Documents & Downloads
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Access project brochures, apartment floor plans
            and other available property documents.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {documents.map((document) => (
            <div
              key={document.id}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="rounded-xl bg-amber-50 p-4 text-amber-600">
                {document.type === "PDF" ? (
                  <FileText size={25} />
                ) : (
                  <FileCheck size={25} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-slate-900">
                  {document.title}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  {document.description}
                </p>

                <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-amber-600">
                  {document.type}
                </p>
              </div>

              {document.url && document.url !== "#" && (
                <a
                  href={document.url}
                  target="_blank"
                  rel="noreferrer"
                  download
                  aria-label={`Download ${document.title}`}
                  className="rounded-xl border border-slate-200 p-3 text-slate-700 transition hover:bg-slate-900 hover:text-white"
                >
                  <Download size={18} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyDocumentCenter;
