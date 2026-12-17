"use client";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchNoteById } from "../../../../lib/api";
import Modal from "../../../../components/Modal/Modal";
import css from "./NotePreview.module.css";
export default function NotePreview({ id }: { id: string }) {
  const router = useRouter();
  const { data, isPending, isError } = useQuery({
    queryKey: ["note", id],
    refetchOnMount: false,
    queryFn: () => fetchNoteById(id),
  });
  return (
    <Modal onClose={() => router.back()} titleId="note-preview-title">
      <article className={css.container}>
        <div className={css.header}>
          <h2 id="note-preview-title">{data?.title ?? "Note details"}</h2>
          <button type="button" onClick={() => router.back()}>
            Close
          </button>
        </div>
        {isPending ? (
          <p role="status">Loading, please wait...</p>
        ) : isError || !data ? (
          <p role="alert">Could not fetch note details.</p>
        ) : (
          <>
            <p className={css.tag}>{data.tag}</p>
            <p className={css.content}>{data.content}</p>
            <time className={css.date} dateTime={data.createdAt}>
              {data.createdAt.slice(0, 10)}
            </time>
          </>
        )}
      </article>
    </Modal>
  );
}
