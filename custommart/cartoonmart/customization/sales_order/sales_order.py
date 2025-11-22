import frappe

@frappe.whitelist()
def create_employee_link(data):
	# frappe.throw(data)
	if isinstance(data, str):
		import json
		data = json.loads(data)

	# # Create new Employee document
	emp = frappe.new_doc('Employee')
	emp.first_name = data.get('first_name') # type: ignore
	emp.last_name = data.get('last_name') # type: ignore
	emp.gender = data.get('gender') # type: ignore
	emp.date_of_birth = data.get('date_of_birth') # type: ignore
	emp.date_of_joining = data.get('date_of_joining') # type: ignore
	emp.insert(ignore_permissions=True)

	# # Optionally link employee with sales order (custom field)

	frappe.db.commit()
	return emp.name
