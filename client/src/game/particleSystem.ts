import { Scene } from "@babylonjs/core/scene";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Color3 } from "@babylonjs/core/Maths/math.color";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";

export class ParticleSystem {
  private scene: Scene;

  constructor(scene: Scene) {
    this.scene = scene;
  }

  public createSuccessParticles(position: Vector3): void {
    // Create golden particles for success
    for (let i = 0; i < 20; i++) {
      const particle = MeshBuilder.CreateSphere(
        `particle_${i}`,
        { diameter: 0.5 },
        this.scene
      );
      particle.position = position.clone();

      const material = new StandardMaterial(`particleMat_${i}`, this.scene);
      material.emissiveColor = new Color3(1, 0.84, 0.1); // Gold
      particle.material = material;

      // Animate particle
      const velocity = new Vector3(
        (Math.random() - 0.5) * 2,
        Math.random() * 2,
        (Math.random() - 0.5) * 2
      );

      let lifetime = 1000; // ms
      const startTime = Date.now();

      const updateParticle = () => {
        const elapsed = Date.now() - startTime;
        if (elapsed > lifetime) {
          particle.dispose();
          return;
        }

        particle.position.addInPlace(velocity.scale(0.01));
        const alpha = 1 - elapsed / lifetime;
        material.alpha = alpha;

        setTimeout(updateParticle, 16);
      };

      updateParticle();
    }
  }

  public createErrorFlash(position: Vector3): void {
    // Create red flash for error
    const flash = MeshBuilder.CreateBox("errorFlash", { size: 100 }, this.scene);
    flash.position = position;

    const material = new StandardMaterial("errorMaterial", this.scene);
    material.emissiveColor = new Color3(1, 0, 0.43); // Magenta
    material.alpha = 0.3;
    flash.material = material;

    // Fade out
    const startTime = Date.now();
    const duration = 300;

    const updateFlash = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed > duration) {
        flash.dispose();
        return;
      }

      material.alpha = 0.3 * (1 - elapsed / duration);
      setTimeout(updateFlash, 16);
    };

    updateFlash();
  }

  public dispose(): void {
    // Cleanup
  }
}
