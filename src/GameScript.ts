const { regClass, property } = Laya;
import NES from "./nes/nes";
import Controller, { ButtonKey } from "./nes/controller";
@regClass()
export class GameScript extends Laya.Script {
    //declare owner : Laya.Sprite3D;
    declare owner: Laya.Sprite;

    @property(Laya.GImage) window: Laya.GImage;
    data: any
    texture2D: Laya.Texture2D
    texture: Laya.Texture;
    pixelBuffer: Uint8Array;
    nes: NES;
    buttons: []
    currentDirectionButtons: ButtonKey[] = [];
    lastPrintTime: number = performance.now();
    frameCount: number = 0;
    totalFrameTime: number = 0;
    totalOnFrameTime: number = 0;
    //组件被激活后执行，此时所有节点和组件均已创建完毕，此方法只执行一次
    onAwake(): void {
        this.texture2D = new Laya.Texture2D(256, 240, Laya.TextureFormat.R8G8B8A8, false, false);
        this.texture = new Laya.Texture(this.texture2D);
        this.pixelBuffer = new Uint8Array(256 * 240 * 4);
        Laya.loader.load("resources/Contra.bin", Laya.Handler.create(this, this.onLoaded));
        const opts = {
            onFrame: this.onFrame.bind(this)
        };
        this.nes = new NES(opts);
    }
    onFrame(frameBuffer: Uint32Array) {
        const start = performance.now();
        // Convert BGR to RGBA (assuming NES outputs BGR)
        for (let i = 0; i < frameBuffer.length; i++) {
            const color = frameBuffer[i];
            const b = (color >> 16) & 0xFF;
            const g = (color >> 8) & 0xFF;
            const r = color & 0xFF;
            const a = 0xFF; // Full alpha
            const offset = i * 4;
            this.pixelBuffer[offset] = r;
            this.pixelBuffer[offset + 1] = g;
            this.pixelBuffer[offset + 2] = b;
            this.pixelBuffer[offset + 3] = a;
        }
        this.texture2D.setPixelsData(this.pixelBuffer, false, false);
        this.window.texture = this.texture;
        const end = performance.now();
        this.totalOnFrameTime += end - start;
    }
    onLoaded(source: any): void {
        this.data = source.data;
        this.nes.loadROM(this.data);
        Laya.stage.on("JoyStickAngle", this, (angle: number) => {
            // 先抬起所有当前的方向按钮
            for (const btn of this.currentDirectionButtons) {
                this.nes.buttonUp(1, btn);
            }
            this.currentDirectionButtons = [];
            if (angle !== -1) {
                const buttons: ButtonKey[] = [];
                if (angle === 0) buttons.push(Controller.BUTTON_DOWN);
                else if (angle === 45) { buttons.push(Controller.BUTTON_DOWN, Controller.BUTTON_RIGHT); }
                else if (angle === 90) buttons.push(Controller.BUTTON_RIGHT);
                else if (angle === 135) { buttons.push(Controller.BUTTON_UP, Controller.BUTTON_RIGHT); }
                else if (angle === 180) buttons.push(Controller.BUTTON_UP);
                else if (angle === 225) { buttons.push(Controller.BUTTON_UP, Controller.BUTTON_LEFT); }
                else if (angle === 270) buttons.push(Controller.BUTTON_LEFT);
                else if (angle === 315) { buttons.push(Controller.BUTTON_DOWN, Controller.BUTTON_LEFT); }
                else return; // 忽略其他角度
                for (const btn of buttons) {
                    this.nes.buttonDown(1, btn);
                }
                this.currentDirectionButtons = buttons;
            }
            // 当 angle === -1 时，所有方向按钮已抬起
        });
        Laya.stage.on("StartDown", this, () => {
            this.nes.buttonDown(1, Controller.BUTTON_START)
        });
        Laya.stage.on("StartUp", this, () => {
            this.nes.buttonUp(1, Controller.BUTTON_START)
        });
        Laya.stage.on("SelectDown", this, () => {
            this.nes.buttonDown(1, Controller.BUTTON_SELECT)
        });
        Laya.stage.on("SelectUp", this, () => {
            this.nes.buttonUp(1, Controller.BUTTON_SELECT)
        });
        Laya.stage.on("ADown", this, () => {
            this.nes.buttonDown(1, Controller.BUTTON_A)
        });
        Laya.stage.on("AUp", this, () => {
            this.nes.buttonUp(1, Controller.BUTTON_A)
        });
        Laya.stage.on("BDown", this, () => {
            this.nes.buttonDown(1, Controller.BUTTON_B)
        });
        Laya.stage.on("BUp", this, () => {
            this.nes.buttonUp(1, Controller.BUTTON_B)
        });

    }
    //组件被启用后执行，例如节点被添加到舞台后
    onEnable(): void {

    }

    //组件被禁用时执行，例如从节点从舞台移除后
    //onDisable(): void {}

    //第一次执行update之前执行，只会执行一次
    //onStart(): void {}

    //手动调用节点销毁时执行
    //onDestroy(): void {}

    //每帧更新时执行，尽量不要在这里写大循环逻辑或者使用getComponent方法
    onUpdate(): void {
        if (this.data) {
            const start = performance.now();
            this.nes.frame();
            const end = performance.now();
            this.totalFrameTime += end - start;
            this.frameCount++;
            if (performance.now() - this.lastPrintTime > 1000) {
                console.log(`平均模拟时间: ${(this.totalFrameTime / this.frameCount).toFixed(2)} ms, 平均图像处理时间: ${(this.totalOnFrameTime / this.frameCount).toFixed(2)} ms`);
                this.lastPrintTime = performance.now();
                this.frameCount = 0;
                this.totalFrameTime = 0;
                this.totalOnFrameTime = 0;
            }
        }
    }

    //每帧更新时执行，在update之后执行，尽量不要在这里写大循环逻辑或者使用getComponent方法
    //onLateUpdate(): void {}

    //鼠标点击后执行。与交互相关的还有onMouseDown等十多个函数，具体请参阅文档。
    //onMouseClick(): void {}
}