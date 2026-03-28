import { page, route } from '@cocojs/mvc';
import { Carousel } from 'coco-official-website-kit';

@route("/carousel")
@page()
class CarouselPage {

  render() {
    return <div className={'flex flex-row gap-2 p-4'}>
      <Carousel>
        <div>
          <h3 style={{ backgroundColor: '#364d79', height: '200px' }}>1</h3>
        </div>
        <div>
          <h3 style={{ backgroundColor: '#364d79', height: '200px' }}>2</h3>
        </div>
        <div>
          <h3 style={{ backgroundColor: '#364d79', height: '200px' }}>3</h3>
        </div>
      </Carousel>
    </div>
  }
}

export default CarouselPage;