/**
 * 轮播图组件
 */
import { view, reactive } from '@cocojs/mvc'

@view()
class Carousel {

    props: {
        // 轮播图列表
        children: any[];
    };

    @reactive()
    currentIndex = 0;

    // 下一张
    next = () => {
        const { children } = this.props;
        this.currentIndex = (this.currentIndex + 1) % children.length;
    };

    // 上一张
    prev = () => {
        const { children } = this.props;
        this.currentIndex = (this.currentIndex - 1 + children.length) % children.length;
    };

    // 跳转到指定索引
    goTo = (index: number) => {
        this.currentIndex = index;
    };

    render () {
        const { children } = this.props;
        const { currentIndex } = this;

        return (
            <div className="relative w-full h-full overflow-hidden group">
                {/* 轮播内容容器 */}
                <div
                    className="flex h-full transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {children.map((child, index) => (
                        <div key={index} className="w-full h-full flex-shrink-0">
                            {child}
                        </div>
                    ))}
                </div>

                {/* 左箭头 */}
                {children.length > 1 && (
                    <button
                        onClick={this.prev}
                        className="absolute left-4 top-1/2 cursor-pointer -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                )}

                {/* 右箭头 */}
                {children.length > 1 && (
                    <button
                        onClick={this.next}
                        className="absolute right-4 top-1/2 cursor-pointer -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                )}

                {/* 指示器 */}
                {children.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {children.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => this.goTo(index)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                    index === currentIndex ? 'bg-primary w-6' : 'bg-primary/50 hover:bg-primary/80 hover:cursor-pointer'
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        );
    }
}

export default Carousel;
