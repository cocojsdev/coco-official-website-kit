import { page, route } from '@cocojs/mvc';
import { ButtonGroup } from "coco-official-website-kit";

@route("/button-group")
@page()
class ButtonGroupPage {

  btnArray = ['水果', '蔬菜', '荤菜'];

  render() {
    return <div>
      <ButtonGroup btns={this.btnArray}></ButtonGroup>
    </div>
  }
}

export default ButtonGroupPage;