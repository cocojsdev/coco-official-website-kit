import { view, ref } from '@cocojs/mvc';

@view()
class Code {
    props: {
        code?: string;
    }

    @ref()
    ref: {current: HTMLDivElement}

    highlight(codeElm: HTMLElement) {
        let code = codeElm.textContent || "";

        const rules = [
            { name: 'comment', reg: /(\/\/.+)/g, cls: 'text-gray-500 italic' },
            { name: 'string', reg: /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, cls: 'text-green-400' },
            { name: 'keyword', reg: /\b(import|from|function|const|let|var|return|if|else|for|while|export|default)\b/g, cls: 'text-purple-400 font-bold' },
            { name: 'number', reg: /\b(\d+)\b/g, cls: 'text-orange-400' },
            { name: 'func', reg: /\b([a-z_A-Z]\w*)(?=\s*\()/g, cls: 'text-blue-400' }
        ];

        // 1. 先进行基础转义
        let html = code
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        // 2. 核心修复：合并正则，一次性匹配，避免重复嵌套
        // 将所有正则合并为一个大正则，用 | 分隔
        const combinedReg = new RegExp(rules.map(r => r.reg.source).join('|'), 'g');

        html = html.replace(combinedReg, (matched) => {
            // 找到当前匹配项属于哪条规则
            const rule = rules.find(r => matched.match(new RegExp('^' + r.reg.source + '$')));
            if (rule) {
                return `<span class="${rule.cls}">${matched}</span>`;
            }
            return matched;
        });

        codeElm.innerHTML = html;
    }

    viewDidMount() {
        if (this.ref.current) {
            this.highlight(this.ref.current);
        }
    }

    viewDidUpdate() {
        if (this.ref.current) {
            this.highlight(this.ref.current);
        }
    }

    render() {
        return <pre className="p-5 overflow-x-auto leading-relaxed bg-[#f6f8fa] text-[#24292e] font-mono text-sm rounded-lg border border-[#d1d5da] shadow-sm">
            <code ref={this.ref}>
                {this.props.code?.trim()}
            </code>
        </pre>
    }
}

export default Code;