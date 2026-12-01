// 段落標題：純英文整句用 Orbitron；中文標題只有 NVR、車款代號（VR7、VR_）用 Orbitron

const cjk = /[　-〿㐀-鿿＀-￯]/;
const brandWord = /(NVR|VR(?:\d+(?:\.\d+)?|_))/;

export default function Heading({ children, className = "" }: { children: string; className?: string }) {
  if (!cjk.test(children)) {
    return <h2 className={`text-heading font-en ${className}`}>{children}</h2>;
  }

  // split 搭配括號，挑出來的字會在奇數位置
  const parts = children.split(brandWord);
  return (
    <h2 className={`text-heading ${className}`}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-en">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </h2>
  );
}
