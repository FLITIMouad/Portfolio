import { useState } from "react";
import { testGenerator } from "@constants";
import Icon from "./Icon";

// Fictional example for the portfolio. No client code or model calls.
const examples = [
  {
    label: "C# source",
    file: "Shipping.cs",
    code: `public static class Shipping
{
    public static bool IsFree(int total)
    {
        return total >= 50;
    }
}`,
    note: "Free shipping starts at 50. Which tests would catch an off-by-one error?",
  },
  {
    label: "xUnit tests",
    file: "ShippingTests.cs",
    code: `[Theory]
[InlineData(49, false)]
[InlineData(50, true)]
[InlineData(51, true)]
public void FreeShipping(
    int total, bool expected)
{
    var free = Shipping.IsFree(total);
    Assert.Equal(expected, free);
}`,
    note: "The test at 50 fails if someone changes >= to >. The other two cases still pass.",
  },
];

function CodeExample() {
  const [selected, setSelected] = useState(0);
  const { file, code, note } = examples[selected];
  return (
    <figure className="code-example">
      <div role="group" aria-label="Example code">
        {examples.map(({ label }, index) => (
          <button key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p><Icon name="code" size={16}/>Example · {file}</p>
        <pre aria-label={file}><code>{code.split(/(\b(?:public|class|static|bool|int|return|var|void)\b|\b(?:true|false|\d+)\b)/g).map((token, i) => {
          if (i % 2 === 0) return token;
          return <span key={i} className={/^(true|false|\d+)$/.test(token) ? "literal" : "keyword"}>{token}</span>;
        })}</code></pre>
        <figcaption>{note}</figcaption>
      </div>
    </figure>
  );
}

export default function TestGeneratorShowcase() {
  const { slug, type, name, description, highlights, tags } = testGenerator;
  return (
    <article id={slug} className="showcase" aria-labelledby="testgen-title">
      <div>
        <p className="project-type">{type}</p>
        <h3 id="testgen-title">{name}</h3>
        <p>{description}</p>
        <ul className="project-tags">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <details>
          <summary>How it works<Icon name="plus" size={18}/></summary>
          <ol>{highlights.map(step => <li key={step}>{step}</li>)}</ol>
        </details>
      </div>
      <CodeExample/>
    </article>
  );
}
