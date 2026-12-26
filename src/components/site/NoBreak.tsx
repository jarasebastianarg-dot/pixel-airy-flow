import { Fragment } from "react";

const NAME = "B-WAY";

/** A text where B-WAY never splits at its hyphen, "B-" on one line and "WAY" on the next */
export function NoBreak({ children }: { children: string }) {
  return children.split(NAME).map((part, i) => (
    <Fragment key={i}>
      {i > 0 ? <span className="whitespace-nowrap">{NAME}</span> : null}
      {part}
    </Fragment>
  ));
}
