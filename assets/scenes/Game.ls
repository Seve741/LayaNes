{
  "_$ver": 1,
  "_$id": "ve40qcc4",
  "_$type": "Scene",
  "left": 0,
  "right": 0,
  "top": 0,
  "bottom": 0,
  "name": "Scene2D",
  "width": 1334,
  "height": 750,
  "_$comp": [
    {
      "_$type": "e2950f09-8a86-4df7-9daf-f3eae375a75a",
      "scriptPath": "../src/GameScript.ts",
      "window": {
        "_$ref": "nw08oxnc"
      }
    }
  ],
  "_$child": [
    {
      "_$id": "nw08oxnc",
      "_$type": "GImage",
      "name": "window",
      "x": 667,
      "y": 50,
      "width": 256,
      "height": 240,
      "anchorX": 0.5,
      "scaleX": 2,
      "scaleY": 2,
      "background": {
        "_$type": "DrawRectCmd",
        "fillColor": "#ffffff"
      },
      "relations": [
        {
          "_$type": "Relation",
          "target": {
            "_$ref": "ve40qcc4"
          },
          "data": [
            6,
            0
          ]
        }
      ],
      "src": "",
      "autoSize": false
    },
    {
      "_$id": "mmpst27o",
      "_$prefab": "32383dcb-816c-4573-8142-9cac7416e6ec",
      "name": "Select",
      "active": true,
      "x": 447,
      "y": 600,
      "visible": true,
      "relations": [
        {
          "_$type": "Relation",
          "target": {
            "_$ref": "ve40qcc4"
          },
          "data": [
            6,
            1
          ]
        }
      ],
      "_$child": [
        {
          "_$override": "kahpmowa",
          "text": "Select",
          "height": 40
        }
      ]
    },
    {
      "_$id": "gmhdddg4",
      "_$prefab": "32383dcb-816c-4573-8142-9cac7416e6ec",
      "name": "Start",
      "active": true,
      "x": 767,
      "y": 600,
      "visible": true,
      "relations": [
        {
          "_$type": "Relation",
          "target": {
            "_$ref": "ve40qcc4"
          },
          "data": [
            6,
            1
          ]
        }
      ],
      "_$child": [
        {
          "_$override": "kahpmowa",
          "name": "title",
          "text": "Start"
        }
      ]
    },
    {
      "_$id": "2lb60wy8",
      "_$prefab": "32383dcb-816c-4573-8142-9cac7416e6ec",
      "name": "B",
      "active": true,
      "x": 1000,
      "y": 600,
      "width": 100,
      "height": 100,
      "visible": true,
      "relations": [
        {
          "_$type": "Relation",
          "target": {
            "_$ref": "ve40qcc4"
          },
          "data": [
            9,
            0
          ]
        }
      ],
      "_$child": [
        {
          "_$override": "kahpmowa",
          "text": "B",
          "fontSize": 36
        }
      ]
    },
    {
      "_$id": "yhg0eo71",
      "_$prefab": "32383dcb-816c-4573-8142-9cac7416e6ec",
      "name": "A",
      "active": true,
      "x": 1200,
      "y": 500,
      "width": 100,
      "height": 100,
      "visible": true,
      "relations": [
        {
          "_$type": "Relation",
          "target": {
            "_$ref": "ve40qcc4"
          },
          "data": [
            9,
            1
          ]
        }
      ],
      "_$child": [
        {
          "_$override": "kahpmowa",
          "text": "A",
          "fontSize": 36
        }
      ]
    },
    {
      "_$id": "t2k6ygrl",
      "_$type": "GWidget",
      "name": "node",
      "width": 400,
      "height": 750,
      "_$child": [
        {
          "_$id": "wqpij40x",
          "_$prefab": "49c624d8-36a4-4cf1-84cf-15e6fa8ddb64",
          "name": "JoyStick",
          "active": true,
          "x": 100,
          "y": 450,
          "visible": true
        }
      ]
    }
  ]
}