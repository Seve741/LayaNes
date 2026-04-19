const { regClass, property } = Laya;

@regClass()
export class JoyStickScript extends Laya.Script {
    //declare owner : Laya.Sprite3D;
    //declare owner : Laya.Sprite;

    // 摇杆
    private RockerPad: Laya.Sprite;
    // 轴节点
    private Rocker: Laya.Sprite;
    // 摇杆中心坐标
    private centerX: number = 0;
    private centerY: number = 0;
    // 是否移动
    private isMoving: boolean = false;
    private touchId: number = 0;    // 触摸点标识
    public angle: number = -1;    // 角度
    public radians: number = -1;  // 弧度
    // 摇杆轴心最大距离
    private maxDistance: number = 0;
    private maxDistanceSpr: number = 0;
    // 位移
    public deltaX: number = 0;
    public deltaY: number = 0;
    // 用来计算位移与轴节点位置
    private tempV2_1: Laya.Point = new Laya.Point(0, 0);
    private tempV2_2: Laya.Point = new Laya.Point(0, 0);

    constructor() {
        super();
    }

    onAwake() {
        this.RockerPad = this.owner as Laya.Sprite; // 摇杆
        this.Rocker = this.RockerPad.getChildByName("axis") as Laya.Sprite; // 轴节点

        this.centerX = this.Rocker.x;   // 轴节点初始位置
        this.centerY = this.Rocker.y;

        !this.maxDistance && (this.maxDistance = (this.RockerPad.width - this.Rocker.width) / 2);   // 半径差
        this.maxDistanceSpr = this.maxDistance * this.maxDistance;  // 最大距离
    }

    onEnable() {
        // 注册监听
        this.owner.parent.on(Laya.Event.MOUSE_DOWN, this, this.MouseDown);
        this.owner.parent.on(Laya.Event.MOUSE_UP, this, this.MouseUp);
        this.owner.parent.on(Laya.Event.MOUSE_MOVE, this, this.MouseMove);
    }

    MouseDown(e: any): void {
        e.stopPropagation();
        if (e.target.mouseX > this.RockerPad.x &&
            e.target.mouseX < this.RockerPad.x + this.RockerPad.width &&
            e.target.mouseY > this.RockerPad.y &&
            e.target.mouseY < this.RockerPad.y + this.RockerPad.height) {
            // 摇杆产生了位移且未超出摇杆范围
            this.isMoving = true;
            this.touchId = e.touchId;
        }
    }

    MouseUp(e: any): void {
        e.stopPropagation();
        if (e.touchId != this.touchId) {
            return;
        }
        // 重设标志位
        this.isMoving = false;
        // 重置轴节点位置
        this.Rocker.pos(this.centerX, this.centerY);
        // 重置
        this.radians = this.angle = -1;
        Laya.stage.event("JoyStickAngle", this.angle);
    }

    MouseMove(e: any): void {
        e.stopPropagation();
        if (e.touchId != this.touchId) {
            return;
        }
        if (this.isMoving) {
            // 产生了位移
            this.tempV2_1.x = e.target.mouseX;
            this.tempV2_1.y = e.target.mouseY;
            // 坐标转换
            this.tempV2_2 = this.RockerPad.globalToLocal(this.tempV2_1, false);

            // 更新控制点与摇杆中心点位置距离
            this.deltaX = this.tempV2_2.x - this.centerX;
            this.deltaY = this.tempV2_2.y - this.centerY;

            // 计算控制点在摇杆中的角度
            this.angle = Math.atan2(this.deltaX, this.deltaY) * 180 / Math.PI;
            if (this.angle < 0) {
                this.angle += 360;
            }
            // 吸附到 8 个方向（每 45 度一个区间）
            const snapped = Math.round(this.angle / 45) * 45;
            this.angle = snapped === 360 ? 0 : snapped;
            this.radians = Math.PI / 180 * this.angle;
            //console.log(this.angle);
            Laya.stage.event("JoyStickAngle", this.angle);
            var distanceSqr = this.getDistanceSqr(this.centerX, this.centerY, this.tempV2_2.x, this.tempV2_2.y);    // 当前位置与初始位置的距离
            if (distanceSqr > this.maxDistanceSpr) {
                // 摇杆边缘位置
                var x = Math.floor(Math.sin(this.radians) * this.maxDistance + this.centerX);
                var y = Math.floor(Math.cos(this.radians) * this.maxDistance + this.centerY);
                this.Rocker.pos(x, y);
            }
            else {
                // 在摇杆与轴节点之间的范围内，更新位置
                this.Rocker.pos(this.tempV2_2.x, this.tempV2_2.y);
            }

        }
    }

    onDisable() {
        this.owner.parent.off(Laya.Event.MOUSE_DOWN, this, this.MouseDown);
        this.owner.parent.off(Laya.Event.MOUSE_UP, this, this.MouseUp);
        this.owner.parent.off(Laya.Event.MOUSE_MOVE, this, this.MouseMove);
    }

    getDistanceSqr(centerX: number, centerY: number, mouseX: number, mouseY: number): number {
        var dx = centerX - mouseX;
        var dy = centerY - mouseY;
        var distance = dx * dx + dy * dy;
        return distance;
    }
}