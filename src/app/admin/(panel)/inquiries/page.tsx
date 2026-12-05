import { deleteInquiryAction, inquiryStatusAction } from "../../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { backendMode } from "@/lib/env";
import { formatDate } from "@/lib/utils";
import { listInquiries } from "@/services/store";

export default async function InquiriesPage() {
  const inquiries = await listInquiries();
  const btn = "border border-line px-3 py-1.5 text-xs hover:bg-line";
  return (
    <div className="max-w-4xl">
      <h1 className="t-h2">Inquiries</h1>
      {backendMode === "none" && <p role="alert" className="mt-4 text-sm text-red-700">No storage backend configured — website enquiries are being rejected.</p>}
      <ul className="mt-8 space-y-6">
        {inquiries.map((i) => (
          <li key={i.id} className="border border-line bg-surface p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-2xl">{i.fullName}</h2>
              <p className="text-xs text-muted"><time dateTime={i.createdAt}>{formatDate(i.createdAt)}</time> · <span className="uppercase tracking-widest">{i.status}</span></p>
            </div>
            <p className="mt-1 text-sm"><a className="underline" href={`mailto:${i.email}`}>{i.email}</a> · {i.phone}</p>
            <dl className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
              <div><dt className="inline text-muted">Type: </dt><dd className="inline">{i.projectType}</dd></div>
              <div><dt className="inline text-muted">Budget: </dt><dd className="inline">{i.budget}</dd></div>
              <div><dt className="inline text-muted">Location: </dt><dd className="inline">{i.location}</dd></div>
              <div><dt className="inline text-muted">Timeline: </dt><dd className="inline">{i.timeline}</dd></div>
            </dl>
            <p className="mt-4 whitespace-pre-wrap text-sm">{i.message}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {(["new", "contacted", "archived"] as const).filter((s) => s !== i.status).map((s) => (
                <form key={s} action={inquiryStatusAction}><input type="hidden" name="id" value={i.id} /><input type="hidden" name="status" value={s} /><button className={btn}>Mark {s}</button></form>
              ))}
              <form action={deleteInquiryAction}><input type="hidden" name="id" value={i.id} /><ConfirmButton message="Delete this inquiry?" className={`${btn} text-red-700`}>Delete</ConfirmButton></form>
            </div>
          </li>
        ))}
      </ul>
      {inquiries.length === 0 && <p className="mt-8 text-muted">No inquiries yet.</p>}
    </div>
  );
}
