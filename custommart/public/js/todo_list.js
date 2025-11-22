// frappe.listview_settings["Task"] = {
//     hide_name_column: true,
//     add_fields: ["reference_type", "reference_name"],

//     button: {
//       show: function(doc) {
//         return doc.reference_name;
//       },
//       get_label: function() {
//         return __("Open", null, "Access");
//       },
//       get_description: function(doc) {
//         return __("Open {0}", [
//           `${__(doc.reference_type)}: ${doc.reference_name}`
//         ]);
//       },
//       action: function(doc) {
//         frappe.set_route("Form", doc.reference_type, doc
//           .reference_name);
//       },
//     },
//     dropdown_button: {
//       get_label: __("Dropdown"),
//       buttons: [{
//           get_label: __("Button 1"),
//           show: function(doc) {
//             return true;
//           },
//           get_description: function(doc) {
//             return "Open Button 1 " + doc.reference_name;
//           },
//           action: function(doc) {
//             frappe.msgprint("Dropdown Button 1 Clicked " +
//               doc.reference_name);
//           }
//         },
//         {
//           get_label: __("Button 2"),
//           show: function(doc) {
//             return doc.status != "Closed";
//           },
//           get_description: function(doc) {
//             return "Open Button 2 " + doc.reference_name;
//           },
//           action: function(doc) {
//             frappe.msgprint("Dropdown Button 2 Clicked " +
//               doc.reference_name);
//           }
//         },
//         {
//           get_label: __("Button 3"),
//           show: function(doc) {
//             return doc.status != "Cancelled";
//           },
//           get_description: function(doc) {
//             return "Open Button 3 " + doc.reference_name;
//           },
//           action: function(doc) {
//             frappe.msgprint("Dropdown Button 3 Clicked " +
//               doc.reference_name);
//           }
//         },
//       ]
//     }
//   };
// -------------------------------------------------------------------------------
// frappe.listview_settings['Item'] = {
//     refresh: function(listview) {
//         listview.page.add_inner_button(__('Update All'), function() {
//             frappe.prompt([
//                 {
//                     label: 'New Value',
//                     fieldname: 'value',
//                     fieldtype: 'Data',
//                     reqd: 1
//                 }
//             ],
//             function(values) {
//                 frappe.call({
//                     method: 'library_management.library_management.doctype.article.article.update_all_items',
//                     args: { new_value: values.value },
//                     callback: function(r) {
//                         frappe.msgprint(r.message);
//                         listview.refresh();
//                     }
//                 });
//             },
//             __('Update All Items'),
//             __('update'));
//         });
//     }
// };




//---------------------------------------------------------- part - 2 -----------------------------------------------------------------------



// print("Hello world")


// console.log("Loading Item List Customization");
    // frappe.listview_settings["Item"] = {
    //     refresh: function (listview) {
    //         listview.page.add_inner_button(("Assign Users to Items"), function () {
                // const item_names = listview.data.map((doc) => doc.name);
    //             console.log(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>",listview)
    //             const item_names = listview.get_checked_items().map((doc) => doc.name);
                // const item_names = listview.get_selected_items().map((doc) => doc.name);
    //             console.log("Selected Item Names:", item_names);


    //             frappe.call({
    //                 method: "library_management.library_management.doctype.article.article.update_all_items",
    //                 args: { item_names: item_names },
    //                 callback: function (r) {
    //                     if (!r.exc) {
    //                         frappe.msgprint(("Users assigned successfully."));
    //                         listview.refresh();
    //                     } else {
    //                         frappe.msgprint(__("An error occurred while assigning users."));
    //                     }
    //                 },
    //             });
    //         });
    //     },
    // };
//      frappe.listview_settings["Item"] = {
//     add_fields: ["item_name", "name"],
//      button: {
//         show(doc) {
//             return doc.name;
//         },
//         get_label() {
//             return __("Open");
//         },
//         get_description(doc) {
//             return __("Click to open item or perform action");
//         },
//         action(doc) {
//             console.log("Button clicked for Item:", doc.item_name);
//         },
//     },
// };



// frappe.ui.form.on("Item",{
//     after_save: function(frm){
//         frm.add_custom_button(__('Customer detail'),function(){
            // pass
            // frappe.model.get_mapped_doc({
            //     method:"",
            // })

//         },__('Button of customer'))
//     }
// })
// frappe.listview_settings["ToDo"] = {
// 	hide_name_column: true,
// 	add_fields: ["reference_type", "reference_name"],

// 	button: {
// 		show: function (doc) {
// 			return doc.reference_name;
// 		},
// 		get_label: function () {
// 			return __("Open 1", null, "Access");
// 		},
// 		get_description: function (doc) {
// 			return __("Open 1 {0}", [`${__(doc.reference_type)}: ${doc.reference_name}`]);
// 		},
// 		action: function (doc) {
// 			frappe.set_route("Form", doc.reference_type, doc.reference_name);
// 		},
// 	},
// 	dropdown_button: {
// 		get_label: __("Dropdown"),
// 		buttons: [
// 			{
// 				get_label: __("Button 1"),
// 				show: function(doc) {
// 					return true;
// 				},
// 				get_description: function(doc) {
// 					return "Open Button 1 " + doc.reference_name;
// 				},
// 				action: function(doc) {
// 					frappe.msgprint("Dropdown Button 1 Clicked " + doc.reference_name);
// 				}
// 			},
// 			{
// 				get_label: __("Button 2"),
// 				show: function (doc) {
// 					return doc.status != "Closed";
// 				},
// 				get_description: function(doc) {
// 					return "Open Button 2 " + doc.reference_name;
// 				},
// 				action: function(doc) {
// 					frappe.msgprint("Dropdown Button 2 Clicked " + doc.reference_name);
// 				}
// 			},
// 			{
// 				get_label: __("Button 3"),
// 				show: function (doc) {
// 					return doc.status !="Cancelled";
// 				},
// 				get_description: function(doc) {
// 					return "Open Button 3 " + doc.reference_name;
// 				},
// 				action: function(doc) {
// 					frappe.msgprint("Dropdown Button 3 Clicked " + doc.reference_name);
// 				}
// 			},
// 		]
// 	}
// };
