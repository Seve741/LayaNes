const { regClass, property } = Laya;
import NES from "./nes/nes";
@regClass()
export class GameScript extends Laya.Script {
    //declare owner : Laya.Sprite3D;
    declare owner: Laya.Sprite;

    @property(Laya.GImage) window: Laya.GImage;
    data: any
    texture2D: Laya.Texture2D
    texture: Laya.Texture;
    pixelBuffer: Uint8Array;
    nes: any;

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
        Laya.stage.on("JoyStickAngle", this, (angle: number) => {
            console.log("GameScript received JoyStickAngle:", angle);
        });
    }
    onFrame(frameBuffer: Uint32Array) {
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
    }
    onLoaded(source: any): void {
        this.data = source.data;
        this.nes.loadROM(this.data);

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
            this.nes.frame();
        }
    }

    //每帧更新时执行，在update之后执行，尽量不要在这里写大循环逻辑或者使用getComponent方法
    //onLateUpdate(): void {}

    //鼠标点击后执行。与交互相关的还有onMouseDown等十多个函数，具体请参阅文档。
    //onMouseClick(): void {}
}