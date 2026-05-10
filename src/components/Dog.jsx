import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { useGLTF, useTexture, useAnimations } from "@react-three/drei";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const DogModel = () => {
  const model = useGLTF("/models/dog.drc.glb");

  const { actions } = useAnimations(model.animations, model.scene);

  useEffect(() => {
    actions["Take 001"].play();
  }, [actions]);

  const textures = useTexture({
    dogNormalMap: "/dog_normals.jpg",
    branchesNormalMap: "/branches_normals.jpeg",
    defaultMatcap: "/matcap/default.png",
    tomorrowlandMatcap: "/matcap/tomorrowland-matcap.png",
    navyPierMatcap: "/matcap/navy-pier.png",
    msiChicagoMatcap: "/matcap/msi-chicago.png",
    thisWasLouisePhoneMatcap: "/matcap/phone.png",
    kikkFestivalMatcap: "/matcap/kikk.png",
    kennedyCenterMatcap: "/matcap/kennedy.png",
    walloniaMatcap: "/matcap/wallonia.png",
  });

  const material = useRef({
    uMatcapTexture1: { value: textures.defaultMatcap },
    uMatcapTexture2: { value: textures.defaultMatcap },
    uProgress: { value: 0.0 },
  });

  textures.dogNormalMap.flipY = false;
  textures.defaultMatcap.colorSpace = THREE.SRGBColorSpace;
  textures.tomorrowlandMatcap.colorSpace = THREE.SRGBColorSpace;
  textures.navyPierMatcap.colorSpace = THREE.SRGBColorSpace;
  textures.msiChicagoMatcap.colorSpace = THREE.SRGBColorSpace;
  textures.thisWasLouisePhoneMatcap.colorSpace = THREE.SRGBColorSpace;
  textures.kikkFestivalMatcap.colorSpace = THREE.SRGBColorSpace;
  textures.kennedyCenterMatcap.colorSpace = THREE.SRGBColorSpace;
  textures.walloniaMatcap.colorSpace = THREE.SRGBColorSpace;

  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap: textures.dogNormalMap,
    matcap: textures.defaultMatcap,
  });

  const branchesMaterial = new THREE.MeshMatcapMaterial({
    normalMap: textures.branchesNormalMap,
    matcap: textures.defaultMatcap,
    side: THREE.DoubleSide,
  });

  function onBeforeCompile(shader) {
    shader.uniforms.uMatcapTexture1 = material.current.uMatcapTexture1;
    shader.uniforms.uMatcapTexture2 = material.current.uMatcapTexture2;
    shader.uniforms.uProgress = material.current.uProgress;

    shader.fragmentShader = shader.fragmentShader.replace(
      "void main() {",
      `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
      `,
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "vec4 matcapColor = texture2D( matcap, uv );",
      `
        vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
        vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
        float transitionFactor = 0.4;

        float diagonal = (-vViewPosition.x + -vViewPosition.y) * 0.5;

        float progress = smoothstep(uProgress - transitionFactor, uProgress, diagonal + 0.5);

        vec4 matcapColor = mix(matcapColor2, matcapColor1, progress);
      `,
    );
  }

  dogMaterial.onBeforeCompile = onBeforeCompile;
  branchesMaterial.onBeforeCompile = onBeforeCompile;

  model.scene.traverse((child) => {
    if (child.name.includes("DOG")) {
      child.material = dogMaterial;
    } else {
      child.material = branchesMaterial;
    }
  });

  const modelRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#section-1",
        endTrigger: "#section-3",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    tl.to(
      modelRef.current.position,
      {
        y: -0.45,
        z: -1.1,
      },
      "first",
    )
      .to(
        modelRef.current.rotation,
        {
          x: THREE.MathUtils.degToRad(5),
          y: THREE.MathUtils.degToRad(50),
        },
        "second",
      )
      .to(
        ".canvas-overlay",
        {
          opacity: 0,
        },
        "second",
      )
      .to(
        modelRef.current.rotation,
        {
          x: THREE.MathUtils.degToRad(20),
          y: THREE.MathUtils.degToRad(-140),
        },
        "third",
      )
      .to(
        modelRef.current.position,
        {
          x: -0.28,
          y: -0.47,
          z: -0.8,
        },
        "third",
      );
  }, []);

  useEffect(() => {
    const link = document.querySelectorAll(".feature a");

    // TOMORROW LAND
    link[0].addEventListener("mouseenter", () => {
      material.current.uMatcapTexture2.value = textures.tomorrowlandMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    link[0].addEventListener("mouseleave", () => {
      material.current.uMatcapTexture2.value = textures.defaultMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    // NAVY PIER
    link[1].addEventListener("mouseenter", () => {
      material.current.uMatcapTexture2.value = textures.navyPierMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    link[1].addEventListener("mouseleave", () => {
      material.current.uMatcapTexture2.value = textures.defaultMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    // MSI CHICAGO
    link[2].addEventListener("mouseenter", () => {
      material.current.uMatcapTexture2.value = textures.msiChicagoMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    link[2].addEventListener("mouseleave", () => {
      material.current.uMatcapTexture2.value = textures.defaultMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    // THIS WAS LOUISE'S PHONE
    link[3].addEventListener("mouseenter", () => {
      material.current.uMatcapTexture2.value =
        textures.thisWasLouisePhoneMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    link[3].addEventListener("mouseleave", () => {
      material.current.uMatcapTexture2.value = textures.defaultMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    // KIKK FESTIVAL
    link[4].addEventListener("mouseenter", () => {
      material.current.uMatcapTexture2.value = textures.kikkFestivalMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    link[4].addEventListener("mouseleave", () => {
      material.current.uMatcapTexture2.value = textures.defaultMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    // THE KENNEDY CENTER
    link[5].addEventListener("mouseenter", () => {
      material.current.uMatcapTexture2.value = textures.kennedyCenterMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    link[5].addEventListener("mouseleave", () => {
      material.current.uMatcapTexture2.value = textures.defaultMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    // WALLONIA
    link[6].addEventListener("mouseenter", () => {
      material.current.uMatcapTexture2.value = textures.walloniaMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });

    link[6].addEventListener("mouseleave", () => {
      material.current.uMatcapTexture2.value = textures.defaultMatcap;

      gsap.to(material.current.uProgress, {
        value: 1.0,
        duration: 0.5,
        overwrite: true,
        onComplete: () => {
          material.current.uMatcapTexture1.value =
            material.current.uMatcapTexture2.value;
          material.current.uProgress.value = 0.0;
        },
      });
    });
  }, []);

  return (
    <primitive
      ref={modelRef}
      object={model.scene}
      position={[0.17, -0.6, -0.35]}
      rotation={[
        THREE.MathUtils.degToRad(-10),
        THREE.MathUtils.degToRad(40),
        0,
      ]}
    />
  );
};

function Dog() {
  const [infoTitle, setInfoTitle] = useState("");
  const [infoDesc, setInfoDesc] = useState("");

  useEffect(() => {
    const links = document.querySelectorAll(".feature a");
    const infoWrap = document.querySelector(".info-wrap");
    const title = document.querySelector(".info-title");
    const desc = document.querySelector(".info-desc");

    const handleMouseEnter = (titleColor, titleContent, descContent) => {
      title.style.color = titleColor;

      setInfoTitle(titleContent);
      setInfoDesc(descContent);

      gsap.fromTo(
        ".info-wrap",
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, overwrite: true },
      );
    };

    const handleMouseLeave = () => {
      gsap.to(infoWrap, {
        y: -100,
        opacity: 0,
        duration: 0.75,
        overwrite: true,
        onComplete: () => {
          gsap.set(infoWrap, {
            y: 100,
          });
        },
      });
    };

    links.forEach((link, index) => {
      if (index + 1 === 1)
        link.addEventListener("mouseenter", () =>
          handleMouseEnter(
            "red",
            "WEB",
            <>
              Building a new kind of
              <br />
              immersive experience for
              <br />
              the famous music festival
            </>,
          ),
        );
      else if (index + 1 === 2)
        link.addEventListener("mouseenter", () =>
          handleMouseEnter(
            "#646d9e",
            "STRATEGY",
            <>
              "Enchanted Waters" is an immersive
              <br />
              and uplifting reflection on Chigago's
              <br />
              relationship with Lake Michigan
            </>,
          ),
        );
      else if (index + 1 === 3)
        link.addEventListener("mouseenter", () =>
          handleMouseEnter(
            "#646d9e",
            "STRATEGY",
            <>
              Rethinking, redesigning and improving
              <br />
              the website of the great & famous
              <br />
              Museum of Science and Industry of Chicago
            </>,
          ),
        );
      else if (index + 1 === 4)
        link.addEventListener("mouseenter", () =>
          handleMouseEnter(
            "#646d9e",
            "DESIGN",
            <>
              Creating a heart-moving immersive
              <br />
              experience to educate people about
              <br />
              the hell of cyber-bullying
            </>,
          ),
        );
      else if (index + 1 === 5)
        link.addEventListener("mouseenter", () =>
          handleMouseEnter(
            "#646d9e",
            "DESIGN",
            <>
              Another KIKK Festival yearly revamp: The "Species
              <br />
              and Beyond" edition
            </>,
          ),
        );
      else if (index + 1 === 6)
        link.addEventListener("mouseenter", () =>
          handleMouseEnter(
            "green",
            "DESIGN",
            <>
              Building an immersive website
              <br />
              to celebrate the memory of the
              <br />
              unforgettable John F. Kennedy
            </>,
          ),
        );
      else
        link.addEventListener("mouseenter", () =>
          handleMouseEnter(
            "red",
            "DESIGN",
            <>
              Imagining and designing an orinic
              <br />
              universe to promote the upcoming
              <br />
              season of a reown Belgian opera house
            </>,
          ),
        );
      link.addEventListener("mouseleave", handleMouseLeave);
    });
  });

  useGSAP(() => {
    gsap.to(".canvas-overlay", {
      opacity: 1,
      scrollTrigger: {
        trigger: "#section-1",
        endTrigger: "#section-2",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  // useGSAP(() => {
  //   gsap.to(".canvas-overlay", {
  //     opacity: 0,
  //     scrollTrigger: {
  //       trigger: "#section-1",
  //       endTrigger: "#section-2",
  //       start: "top top",
  //       end: "center center",
  //       scrub: 1,
  //       markers: true,
  //     },
  //   });
  // }, []);

  return (
    <>
      <div className="background-wrap">
        <img src="/tomorrowland.png" alt="" className="background" />
        <img src="/navy-pier.png" alt="" className="background" />
        <img src="/chicago.png" alt="" className="background" />
        <img src="/phone.png" alt="" className="background" />
        <img src="/kikk.png" alt="" className="background" />
        <img src="/kennedy.png" alt="" className="background" />
        <img src="/wallonia.png" alt="" className="background" />
      </div>

      <div className="info-wrap">
        <p className="info-title">{infoTitle}</p>
        <p className="info-desc">{infoDesc}</p>
      </div>

      <div className="canvas-overlay"></div>

      <Canvas
        camera={{ position: [0, 0, 0] }}
        gl={{
          toneMapping: THREE.ReinhardToneMapping,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        id="canvas"
        style={{
          height: "100vh",
          width: "100vw",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      >
        <DogModel />
      </Canvas>
    </>
  );
}

export default Dog;
