import type { ReactNode } from 'react';
import type { Block } from '@/app/lib/seoContent';

function Table({ block }: { block: Extract<Block, { type: 'table' }> }) {
  return (
    <div className="overflow-x-auto mb-6">
      <table className="w-full min-w-[520px] text-left text-sm text-gray-300 border-collapse">
        <thead>
          <tr className="border-b border-white/20 text-white">
            {block.headers.map((header) => (
              <th key={header} className="py-3 pr-4 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-white/10 align-top">
              {row.map((cell, cellIndex) => (
                <td key={`${rowIndex}-${cellIndex}`} className="py-3 pr-4">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function renderBlock(block: Block): ReactNode {
  switch (block.type) {
    case 'p':
      return (
        <p key={block.text} className="text-gray-300 leading-relaxed mb-4">
          {block.text}
        </p>
      );
    case 'ul':
      return (
        <ul key={block.items.join('|')} className="list-disc pl-5 space-y-2 text-gray-300 mb-4">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={block.items.join('|')} className="list-decimal pl-5 space-y-2 text-gray-300 mb-4">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case 'table':
      return <Table key={block.headers.join('|')} block={block} />;
  }
}