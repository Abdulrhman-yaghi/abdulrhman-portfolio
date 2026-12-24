import { useState } from "react";
import type { Content } from "../content";
import "./Shelf.css";

const SHELF_SIZE = 3;
type Order = { id: number; cancelled: boolean };
type State = { stock: number; orders: Order[]; message: string };
type Text = Content["shelf"];

function placeOrder(s: State, t: Text): State {
  if (s.stock === 0)
    return {
      ...s,
      message: t.refused,
    };
  const id = s.orders.length + 1;
  return {
    stock: s.stock - 1,
    orders: [...s.orders, { id, cancelled: false }],
    message: t.confirmed(id, s.stock - 1),
  };
}

function cancelOrder(s: State, id: number, t: Text): State {
  if (s.orders.find((o) => o.id === id)?.cancelled)
    return {
      ...s,
      message: t.alreadyCancelled(id, s.stock),
    };
  return {
    stock: s.stock + 1,
    orders: s.orders.map((o) => (o.id === id ? { ...o, cancelled: true } : o)),
    message: t.cancelled(id, s.stock + 1),
  };
}

const Box = ({ sold }: { sold: boolean }) => (
  <svg className="box" data-sold={sold} viewBox="0 0 100 90" aria-hidden="true">
    <path className="box-side" d="M4 24 L96 21 L94 88 L6 88 Z" />
    <path className="box-lid" d="M4 24 L17 5 L85 3 L96 21 Z" />
    <path className="box-tape" d="M44 4 L57 4 L59 40 L42 41 Z" />
  </svg>
);

/** Stockroom's two stock rules, small enough to play with. */
export function Shelf({ t }: { t: Text }) {
  const [state, setState] = useState<State>({
    stock: SHELF_SIZE,
    orders: [],
    message: t.start,
  });
  return (
    <div className="shelf-demo">
      <div className="shelf-text">
        <h3>{t.title}</h3>
        <p>{t.text}</p>
      </div>
      <div className="shelf-play">
        <div className="shelf">
          {Array.from({ length: SHELF_SIZE }, (_, i) => (
            <Box key={i} sold={i >= state.stock} />
          ))}
        </div>
        <p className="shelf-message" role="status" aria-label={t.statusLabel}>
          {state.message}
        </p>
        <div className="shelf-buttons">
          <button
            className="button"
            type="button"
            onClick={() => setState((s) => placeOrder(s, t))}
          >
            {t.order}
          </button>
          {state.orders.slice(-SHELF_SIZE).map(({ id, cancelled }) => (
            <button
              className="button button-plain"
              type="button"
              key={id}
              onClick={() => setState((s) => cancelOrder(s, id, t))}
            >
              {cancelled ? t.cancelAgain(id) : t.cancel(id)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
