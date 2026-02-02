import { view, ref } from '@cocojs/mvc';

@view()
class InlineCode {
  props: {
    children: string;
  }

  @ref()
  ref: {current: HTMLDivElement}

  highlightInline(code: string): string {
    if (!code) return '';

    // 1. 基础转义
    let html = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // 2. 定义规则 (顺序很重要)
  const rules = [
    { reg: /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, cls: 'text-green-400' }, // 字符串
    { reg: /\b(import|from|const|let|var|return|export|default|function)\b/g, cls: 'text-purple-400' }, // 关键字
    { reg: /\b(\d+)\b/g, cls: 'text-orange-400' }, // 数字
    { reg: /\b([a-z_A-Z]\w*)(?=\s*\()/g, cls: 'text-blue-400' }, // 函数名
    { reg: /[{}[\]()]/g, cls: 'text-gray-400' }, // 括号 (可选)
  ];

  // 3. 统一合并正则，避免重复污染
  const combinedReg = new RegExp(rules.map(r => `(${r.reg.source})`).join('|'), 'g');

  return html.replace(combinedReg, (matched) => {
    // 找到匹配的规则索引
    const index = rules.findIndex(r => new RegExp('^' + r.reg.source + '$').test(matched));
    if (index !== -1) {
      return `<span class="${rules[index].cls}">${matched}</span>`;
    }
    return matched;
  });
};

  viewDidMount() {
    if (this.ref.current) {
      this.ref.current.innerHTML = this.highlightInline(this.props.children);
    }
  }

  render() {
    return <span className="bg-gray-100 text-gray-800 px-1.5 py-0.5 rounded font-mono text-sm mx-1 border border-gray-300 shadow-sm"
     ref={this.ref}></span>
  }
}

export default InlineCode;