import StreamZip from 'node-stream-zip';
import path from 'node:path';
import { stat } from 'node:fs/promises';
import prettyBytes from 'pretty-bytes';

export default async function(eleventyConfig) {

    eleventyConfig.addDataExtension('zip', {
  		parser: async (file) => {
        let zip = new StreamZip.async({ file });
        let list = Object.values(await zip.entries()).map(z => {
          return {
            name: z.name, 
            size: prettyBytes(z.size), 
            isDirectory: z.isDirectory
          }  
        });

        await zip.close();
        let { size } = await stat(file);
  			return {
  				list,
          file: path.basename(file), 
          size: prettyBytes(size)
	  		};
		  },

      // Using `read: false` changes the parser argument to
      // a file path instead of file contents.
      read: false,
	  });

    eleventyConfig.addPassthroughCopy({
        'src/_data/zips': 'zips'
    });

    eleventyConfig.setInputDirectory('src');
};