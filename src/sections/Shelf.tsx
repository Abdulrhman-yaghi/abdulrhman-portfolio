import { useState } from "react";
import "./Shelf.css";

const SHELF_SIZE = 3;
type Order = { id: number; cancelled: boolean };
type State = { stock: number; orders: Order[]; message: string };
const start: State = {
  stock: SHELF_SIZE,
  orders: [],
  message: "Three boxes in stock. Try to sell a fourth.",
};
const boxes = (n: number) => (n === 1 ? "1 box" : `${n} boxes`);

function placeOrder(s: State): State {
  if (s.stock === 0)
    return {
      ...s,
      message: "Refused. The shelf is empty, so no order was created.",
    };
  const id = s.orders.length + 1;
  return {
    stock: s.stock - 1,
    orders: [...s.orders, { id, cancelled: false }],
    message: `Order ${id} confirmed. ${boxes(s.stock - 1)} left.`,
  };
}

function cancelOrder(s: State, id: number): State {
  if (s.orders.find((o) => o.id === id)?.cancelled)
    return {
      ...s,
      message: `Order ${id} was already cancelled, so nothing goes back twice. Still ${boxes(s.stock)}.`,
    };
  return {
    stock: s.stock + 1,
    orders: s.orders.map((o) => (o.id === id ? { ...o, cancelled: true } : o)),
    message: `Order ${id} cancelled. Its box is back, so ${boxes(s.stock + 1)} in stock.`,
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
export function Shelf() {
  const [state, setState] = useState(start);
  return (
    <div className="shelf-demo">
      <div className="shelf-text">
        <h3>Try to oversell it</h3>
        <p>
          Two rules matter most in Stockroom: an order can’t take stock that
          isn’t there, and a cancelled order gives its stock back once. This is
          a small model of both.
        </p>
      </div>
      <div className="shelf-play">
        <div className="shelf">
          {Array.from({ length: SHELF_SIZE }, (_, i) => (
            <Box key={i} sold={i >= state.stock} />
          ))}
        </div>
        <p className="shelf-message" role="status" aria-label="Shelf status">
          {state.message}
        </p>
        <div className="shelf-buttons">
          <button
            className="button"
            type="button"
            onClick={() => setState(placeOrder)}
          >
            Order a box
          </button>
          {state.orders.slice(-SHELF_SIZE).map(({ id, cancelled }) => (
            <button
              className="button button-plain"
              type="button"
              key={id}
              onClick={() => setState((s) => cancelOrder(s, id))}
            >
              Cancel order {id}
              {cancelled && " again"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
