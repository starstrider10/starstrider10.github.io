// Local web derivatives kept separate from generated Cloudinary data.
galleryData.street = [{
  public_id: 'street/DSC01862',
  url: 'assets/street-evening.webp',
  folder: 'street',
  print_title: 'Evening street',
  tags: ['street']
}];

// ponytail: omit stale Cloudinary entry returning 404; keep generated manifest intact.
galleryData['adventure/outdoors'] = (galleryData['adventure/outdoors'] || []).filter(photo =>
  photo.public_id !== 'portraits/20241203-seattleSkyline-DSCF3961_lwdswj');
