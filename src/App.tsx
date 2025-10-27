import { useEffect, useRef } from "react";
import mapboxgl, { Map } from "mapbox-gl";
import { Threebox } from "threebox-plugin";
import * as THREE from "three";
import "mapbox-gl/dist/mapbox-gl.css";
declare global {
  interface Window {
    tb: any;
  }
}
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;
export default function App() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  let model = {
    id: 1,
    coords: [105.85, 21.03],
    model_url: "/pyaterochka_3d.glb",
    name: "pyaterochka_3d",
    rotation: { x: 0, y: 0, z: 0 },
    scale: 1,
    type: "glb",
    units: "meters",
  };
  function handleSelectedChange(e: any) {
    console.log("Đối tượng được chọn thay đổi:", e.detail);
    console.log("Tọa độ hiện tại:", e.detail.coordinates);
    console.log("Vị trí hiện tại:", e.detail.position);
    console.log("góc xoay:", e.detail.rotation);
  }
  function handleObjectDragged(e: any) {
    const obj = e.detail;
    console.log("obj", obj);
    console.log("Tọa độ mới:", obj.draggedObject.coordinates);
    console.log("Vị trí mới:", obj.draggedObject.position);
    console.log("góc xoay mới:", obj.draggedObject.rotation);

    const rotationDeg = {
      x: THREE.MathUtils.radToDeg(obj.draggedObject.rotation.x),
      y: THREE.MathUtils.radToDeg(obj.draggedObject.rotation.y),
      z: THREE.MathUtils.radToDeg(obj.draggedObject.rotation.z),
    };

    console.log("Góc quay thực tế (độ):", rotationDeg);
  }
  useEffect(() => {
    if (!mapContainerRef.current) return;
    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      config: { basemap: { show3dObjects: false } },
      center: [105.85, 21.03],
      zoom: 16,
      pitch: 60,
      bearing: -30,
      antialias: true,
    });
    mapRef.current = map;
    map.on("style.load", () => {
      map.addLayer({
        id: "custom-threebox-model",
        type: "custom",
        renderingMode: "3d",
        onAdd: function (map, gl) {
          window.tb = new Threebox(map, gl, {
            enableSelectingObjects: true,
            enableDraggingObjects: true,
            enableRotatingObjects: true,
            enableHelpTooltips: true,
            defaultLights: true,
          });
          let options = {
            obj: model.model_url,
            type: model.type,
            scale: { x: model.scale, y: model.scale, z: model.scale },
            units: "meters",
          };
          window.tb.loadObj(options, function (obj3D: any) {
            obj3D.setRotation(model.rotation);
            obj3D.setCoords(model.coords);
            window.tb.add(obj3D);

            obj3D.addEventListener("SelectedChange", handleSelectedChange);
            obj3D.addEventListener("ObjectDragged", handleObjectDragged);
          });
        },
        render: function () {
          window.tb.update();
        },
      });
    });
    return () => map.remove();
  }, []);
  return (
    <div ref={mapContainerRef} style={{ width: "100vw", height: "100vh" }} />
  );
}
