"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/lib/store";
import type { CompareMode } from "@/lib/types";
import { Field, Modal } from "./ui";

export const modeInfo: Record<CompareMode, { label: string; text: string }> = {
  simples: { label: "Simples", text: "Comparar opções de um único produto e escolher uma. Ex.: qual geladeira comprar." },
  composto: { label: "Composto", text: "Comprar vários itens e somar tudo. Ex.: supermercado, materiais." },
};

export function NewDialog({ kind, onClose }: { kind: "comparativo" | "orcamento"; onClose: () => void }) {
  const router = useRouter();
  const newComparison = useApp((s) => s.newComparison);
  const newQuote = useApp((s) => s.newQuote);
  const [name, setName] = useState("");
  const [mode, setMode] = useState<CompareMode>("simples");
  const isCompare = kind === "comparativo";

  const create = () => {
    const title = name.trim();
    if (!title) return;
    router.push(isCompare ? `/comparativos/${newComparison(undefined, { title, mode })}` : `/orcamentos/${newQuote(undefined, title)}`);
    onClose();
  };

  return (
    <Modal
      title={isCompare ? "Novo comparativo" : "Novo orçamento"}
      onClose={onClose}
      footer={
        <>
          <button className="btn" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={create} disabled={!name.trim()}>Criar</button>
        </>
      }
    >
      <Field label="Nome">
        <input autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && create()} placeholder={isCompare ? "Ex.: Geladeira nova" : "Ex.: Instalação elétrica"} />
      </Field>
      {isCompare && (
        <div className="field" style={{ marginBottom: 0 }}>
          <label>Tipo</label>
          <div className="mode-grid">
            {(Object.keys(modeInfo) as CompareMode[]).map((m) => (
              <button key={m} className={"mode-card" + (mode === m ? " on" : "")} aria-pressed={mode === m} onClick={() => setMode(m)}>
                <b>{modeInfo[m].label}</b>
                <span>{modeInfo[m].text}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
}
