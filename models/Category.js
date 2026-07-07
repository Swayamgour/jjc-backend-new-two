const mongoose = require("mongoose");
const slugify = require("slugify");

const categorySchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: [true, "Category name is required"],
			trim: true,
			unique: true,
			maxlength: 100,
		},

		slug: {
			type: String,
			unique: true,
			lowercase: true,
		},

		subcategories: [
			{
				name: {
					type: String,
					required: true,
					trim: true,
				},
				slug: {
					type: String,
					lowercase: true,
				},
			},
		],

		isPublished: {
			type: Boolean,
			default: true,
		},

		order: {
			type: Number,
			default: 0,
		},
	},
	{
		timestamps: true,
	},
);

categorySchema.pre("save", function () {
	// Generate category slug
	if (this.isModified("name") || this.isNew) {
		this.slug = slugify(this.name, {
			lower: true,
			strict: true,
		});
	}

	// Generate subcategory slugs
	if (this.subcategories?.length) {

		this.subcategories.forEach((sub) => {
			sub.slug = slugify(sub.slug?.trim() || sub.name, {
				lower: true,
				strict: true,
			});
		});
	}
});

module.exports = mongoose.model("Category", categorySchema);
