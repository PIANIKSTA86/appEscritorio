from flask import Blueprint, request, jsonify
from extensions import db
from models import InventoryLine, InventoryGroup

inventory_bp = Blueprint('inventory', __name__)

# Routes for Inventory Lines
@inventory_bp.route('/inventory/lines', methods=['GET'])
def get_inventory_lines():
    lines = InventoryLine.query.all()
    return jsonify([line.to_dict() for line in lines])

@inventory_bp.route('/inventory/lines', methods=['POST'])
def create_inventory_line():
    data = request.json
    line = InventoryLine(name=data['name'], description=data.get('description'))
    db.session.add(line)
    db.session.commit()
    return jsonify(line.to_dict()), 201

# Routes for Inventory Groups
@inventory_bp.route('/inventory/groups', methods=['GET'])
def get_inventory_groups():
    groups = InventoryGroup.query.all()
    return jsonify([group.to_dict() for group in groups])

@inventory_bp.route('/inventory/groups', methods=['POST'])
def create_inventory_group():
    data = request.json
    group = InventoryGroup(name=data['name'], description=data.get('description'), line_id=data['line_id'])
    db.session.add(group)
    db.session.commit()
    return jsonify(group.to_dict()), 201

# Helper methods to_dict for models
InventoryLine.to_dict = lambda self: {
    'id': self.id,
    'name': self.name,
    'description': self.description,
    'is_active': self.is_active,
    'created_at': self.created_at
}

InventoryGroup.to_dict = lambda self: {
    'id': self.id,
    'name': self.name,
    'description': self.description,
    'line_id': self.line_id,
    'is_active': self.is_active,
    'created_at': self.created_at
}
