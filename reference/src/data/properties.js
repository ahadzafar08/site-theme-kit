// SINGLE SOURCE OF TRUTH for all property listings.
// Used by the home page cards (App.jsx) and the detail page (PropertyDetails.jsx).
//
// `image` and `gallery` entries are either an Unsplash photo id (e.g. 'photo-1600607687939-ce8a6c25118c')
// or a full https:// URL / local path. Resolve them with photo() before rendering.

export const properties = [
    {
        id: 'glass-residence',
        name: 'The Glass Residence',
        location: 'Gurugram, Haryana',
        price: '₹4.8 Cr',
        type: 'CONTEMPORARY VILLA',
        image: 'photo-1600607687939-ce8a6c25118c',
        bedrooms: 4,
        bathrooms: 5,
        area: '4,200 sq. ft.',
        description: 'A striking contemporary residence where architectural elegance meets modern luxury. Designed with expansive glass walls, open living spaces and seamless indoor-outdoor connections.',
        features: ['Private Swimming Pool', 'Landscaped Garden', 'Smart Home Automation', 'Private Parking', 'Modular Kitchen', '24/7 Security'],
        gallery: [
            'photo-1600607687939-ce8a6c25118c',
            'photo-1600607687920-4e2a09cf159d',
            'photo-1600607687644-c7171b42498f'
        ]
    },
    {
        id: 'modern-sanctuary',
        name: 'The Modern Sanctuary',
        location: 'New Delhi',
        price: '₹6.2 Cr',
        type: 'LUXURY RESIDENCE',
        image: 'photo-1600607687920-4e2a09cf159d',
        bedrooms: 5,
        bathrooms: 6,
        area: '5,500 sq. ft.',
        description: 'An exceptional luxury residence combining refined interiors, generous living spaces and timeless architecture in a prestigious location.',
        features: ['Private Terrace', 'Designer Interiors', 'Smart Home Automation', 'Premium Kitchen', 'Private Parking', '24/7 Security'],
        gallery: [
            'photo-1600607687939-ce8a6c25118c',
            'photo-1600607687920-4e2a09cf159d',
            'photo-1600607687644-c7171b42498f'
        ]
    },
    {
        id: 'hillside-estate',
        name: 'The Hillside Estate',
        location: 'Lonavala, Maharashtra',
        price: '₹3.5 Cr',
        type: 'PRIVATE ESTATE',
        image: 'photo-1600607687644-c7171b42498f',
        bedrooms: 4,
        bathrooms: 4,
        area: '3,800 sq. ft.',
        description: 'A peaceful private estate surrounded by natural beauty. Enjoy privacy, open spaces and a relaxed lifestyle away from the city.',
        features: ['Mountain Views', 'Private Garden', 'Swimming Pool', 'Outdoor Lounge', 'Private Parking', 'Security'],
        gallery: [
            'photo-1600607687939-ce8a6c25118c',
            'photo-1600607687920-4e2a09cf159d',
            'photo-1600607687644-c7171b42498f'
        ]
    }
]

// Turns an image reference into a usable URL at the requested width.
export function photo(ref, width = 1200) {
    if (!ref) return ''
    if (/^(https?:)?\/\//.test(ref) || ref.startsWith('/')) return ref
    return `https://images.unsplash.com/${ref}?auto=format&fit=crop&w=${width}&q=85`
}
