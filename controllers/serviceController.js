const Service = require("../models/Service");
const Category = require("../models/Category");

const { cloudinary } = require("../config/cloudinary");
const slugify = require("slugify");


/* ==============================
 JSON PARSER
================================ */

const parseJsonFields = (body, fields) => {

  fields.forEach((field) => {

    if (
      body[field] &&
      typeof body[field] === "string"
    ) {

      try {

        body[field] = JSON.parse(
          body[field]
        );

      } catch (error) {

        throw new Error(
          `Invalid JSON ${field}`
        );

      }

    }

  });

};





/* ==============================
 GET ALL SERVICES
================================ */


exports.getAllServices = async (req, res) => {

  try {


    const filter = {};


    if (req.query.subCategory) {

      filter.subCategory = req.query.subCategory;

    }



    const services =
      await Service.find(filter)
        .sort({ order: 1 });



    const data = await Promise.all(

      services.map(async (service) => {


        const obj = service.toObject();



        const category =
          await Category.findOne(
            {
              "subcategories._id":
                service.subCategory
            },
            {
              subcategories: 1
            }
          );



        if (category) {


          const subCategory =
            category.subcategories.id(
              service.subCategory
            );


          obj.subCategory =
            service.subCategory;


          obj.subCategoryName =
            subCategory?.name || "";


        } else {


          obj.subCategory =
            service.subCategory;


          obj.subCategoryName = "";


        }



        return obj;



      })

    );



    res.status(200).json({

      success: true,

      count: data.length,

      data

    });



  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }


};








/* ==============================
 GET SINGLE SERVICE
================================ */


exports.getService = async (req, res) => {


  try {


    const service =
      await Service.findOne({
        slug: req.params.slug
      });



    if (!service) {

      return res.status(404).json({

        success: false,

        message: "Service not found"

      });

    }



    const obj =
      service.toObject();



    const category =
      await Category.findOne(
        {
          "subcategories._id":
            service.subCategory
        },
        {
          subcategories: 1
        }
      );



    if (category) {


      const subCategory =
        category.subcategories.id(
          service.subCategory
        );


      obj.subCategory =
        service.subCategory;


      obj.subCategoryName =
        subCategory?.name || "";


    }



    res.status(200).json({

      success: true,

      data: obj

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }



};









/* ==============================
 CREATE SERVICE
================================ */



exports.createService = async (req, res) => {


  try {


    const body = { ...req.body };



    const jsonFields = [

      "breadcrumb",

      "hero",

      "overview",

      "challenges",

      "serviceScope",

      "relatedPlatforms",

      "deliveryProcess",

      "industryExamples",

      "costFactors",

      "benefits",

      "faqs",

      "caseStudies",

      "cta",

      "theme",

      "seo"

    ];



    parseJsonFields(
      body,
      jsonFields
    );



    // default objects

    body.hero =
      body.hero || {};


    body.overview =
      body.overview || {};





    const heroFile =
      req.files?.heroImage?.[0];


    const overviewFile =
      req.files?.overviewImage?.[0];





    // hero image


    if (heroFile) {


      body.hero.image = {

        url: heroFile.path,

        publicId: heroFile.filename

      };


    }




    // overview image


    if (overviewFile) {


      body.overview.image = {

        url: overviewFile.path,

        publicId: overviewFile.filename

      };


    }





    body.urlPath =
      `/services/${slugify(
        body.title,
        {
          lower: true,
          strict: true
        }
      )}`;





    const service =
      await Service.create(body);





    res.status(201).json({

      success: true,

      data: service

    });




  } catch (error) {



    res.status(400).json({

      success: false,

      message: error.message

    });


  }



};











/* ==============================
 UPDATE SERVICE
================================ */


exports.updateService = async (req, res) => {


  try {


    const body =
      { ...req.body };



    const jsonFields = [

      "breadcrumb",

      "hero",

      "overview",

      "challenges",

      "serviceScope",

      "relatedPlatforms",

      "deliveryProcess",

      "industryExamples",

      "costFactors",

      "benefits",

      "faqs",

      "caseStudies",

      "cta",

      "theme",

      "seo"

    ];


    parseJsonFields(
      body,
      jsonFields
    );





    const existingService =
      await Service.findOne({

        slug: req.params.slug

      });




    if (!existingService) {


      return res.status(404).json({

        success: false,

        message: "Service not found"

      });


    }




    /* slug update */

    if (body.slug?.trim()) {


      body.slug =
        slugify(body.slug, {
          lower: true,
          strict: true
        });


    } else if (body.title) {


      body.slug =
        slugify(body.title, {
          lower: true,
          strict: true
        });


    }




    /* duplicate slug */


    if (body.slug) {


      const exists =
        await Service.findOne({

          slug: body.slug,

          _id: {
            $ne: existingService._id
          }

        });



      if (exists) {

        return res.status(400).json({

          success: false,

          message:
            "Slug already exists"

        });

      }


    }





    /* merge objects */


    body.hero = {

      ...(existingService.hero?.toObject?.() || {}),

      ...(body.hero || {})

    };



    body.overview = {

      ...(existingService.overview?.toObject?.() || {}),

      ...(body.overview || {})

    };





    const heroFile =
      req.files?.heroImage?.[0];


    const overviewFile =
      req.files?.overviewImage?.[0];





    /* hero image update */


    if (heroFile) {


      const old =
        existingService.hero
          ?.image
          ?.publicId;



      body.hero.image = {

        url: heroFile.path,

        publicId: heroFile.filename

      };



      if (old && old !== heroFile.filename) {


        await cloudinary
          .uploader
          .destroy(old);


      }


    }





    /* overview image update */


    if (overviewFile) {



      const old =
        existingService
          .overview
          ?.image
          ?.publicId;




      body.overview.image = {

        url: overviewFile.path,

        publicId: overviewFile.filename

      };




      if (
        old &&
        old !== overviewFile.filename
      ) {

        await cloudinary
          .uploader
          .destroy(old);

      }



    }





    const updated =
      await Service.findOneAndUpdate(

        {
          slug: req.params.slug
        },

        body,

        {
          new: true,
          runValidators: true
        }

      );





    res.status(200).json({

      success: true,

      message:
        "Service updated successfully",

      data: updated

    });






  } catch (error) {



    res.status(500).json({

      success: false,

      message: error.message

    });


  }


};









/* ==============================
 DELETE SERVICE
================================ */



exports.deleteService = async (req, res) => {


  try {


    const service =
      await Service.findOne({
        slug: req.params.slug
      });



    if (!service) {

      return res.status(404).json({

        success: false,

        message: "Service not found"

      });

    }





    const hero =
      service.hero?.image?.publicId;


    const overview =
      service.overview?.image?.publicId;




    if (hero) {

      await cloudinary
        .uploader
        .destroy(hero);

    }


    if (overview) {

      await cloudinary
        .uploader
        .destroy(overview);

    }





    await service.deleteOne();




    res.json({

      success: true,

      message:
        "Service deleted successfully"

    });




  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }



};








/* ==============================
 PUBLISH
================================ */



exports.togglePublish = async (req, res) => {


  try {


    const service =
      await Service.findById(
        req.params.id
      );



    if (!service) {

      return res.status(404).json({

        success: false,

        message: "Service not found"

      });

    }


    service.isPublished =
      !service.isPublished;


    await service.save();




    res.json({

      success: true,

      data: service

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }



};










/* ==============================
 MENU GROUP BY SUBCATEGORY
================================ */



exports.getMenuServices = async (req, res) => {


  try {


    const services =
      await Service.find({

        isPublished: true

      })
        .select(
          "title slug subCategory shortDescription order"
        )
        .sort({ order: 1 });




    const grouped = {};




    for (
      const service of services
    ) {



      const category =
        await Category.findOne(
          {
            "subcategories._id":
              service.subCategory
          },
          {
            subcategories: 1
          }
        );




      if (!category) continue;




      const sub =
        category.subcategories.id(
          service.subCategory
        );



      if (!sub) continue;




      if (!grouped[sub.name]) {

        grouped[sub.name] = [];

      }



      grouped[sub.name].push({

        title: service.title,

        slug: service.slug,

        shortDescription:
          service.shortDescription

      });


    }




    res.json({

      success: true,

      data: grouped

    });




  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message

    });


  }



};