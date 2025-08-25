import { GifApiItem, Image } from '@images/interfaces';

export class ImageMapper {
  static mapGiphyItemToImage(giphyApiItem: GifApiItem): Image {
    return {
      id: giphyApiItem.id,
      title: giphyApiItem.title,
      url: giphyApiItem.images.original.url,
    };
  }

  static mapGiphyItemsToImages(giphyApiItems: GifApiItem[]): Image[] {
    return giphyApiItems.map(this.mapGiphyItemToImage);
  }
}
