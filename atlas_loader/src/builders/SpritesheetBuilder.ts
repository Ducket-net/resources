import fs from 'fs';
import nodeSpriteGenerator from 'node-sprite-generator';

export class SpritesheetBuilder {

    public build(assetName: string, outputPath: string): Promise<boolean> {
        return new Promise<boolean>(resolve => {
            console.log(outputPath);
            try {
                // The spritesheet is written into the same folder the source glob reads.
                // If a previous run left it behind (e.g. the visualization step failed),
                // it gets packed into the next spritesheet and grows every run until the
                // runner runs out of memory. Remove any stale output before building.
                const spritePath = `${outputPath}/${assetName}/${assetName}.png`;
                if (fs.existsSync(spritePath)) {
                    fs.unlinkSync(spritePath);
                }

                nodeSpriteGenerator({
                    src: [
                        `${outputPath}/${assetName}/*.png`
                    ],
                    spritePath,
                    stylesheetPath: `${outputPath}/${assetName}/${assetName}.json`,
                    layout: 'packed',
                    compositor: 'jimp',
                    stylesheet: './src/assets/spritesheet.tpl',
                }, (err) => {
                    if (err) {
                        console.log(err);
                        resolve(false);
                    }
                    resolve(true);
                });
            } catch(e) {
                resolve(false);
            }
        });
    }

}
